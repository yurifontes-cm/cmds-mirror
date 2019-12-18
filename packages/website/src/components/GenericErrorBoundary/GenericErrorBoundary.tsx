import React, {Component} from 'react';
import {Banner} from '@cmds/banner';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';

interface GenericErrorBoundaryProps {}

interface GenericErrorBoundaryState {
    hasError: boolean;
    error?: any;
    info?: any;
}

class GenericErrorBoundary extends Component<GenericErrorBoundaryProps, GenericErrorBoundaryState> {

    constructor(props: GenericErrorBoundaryProps) {
        super(props);
        this.state = {
            hasError: false,
        };
    }

    componentDidCatch(error, info) {

        this.setState({
            hasError: true,
            error,
            info
        });

        console.log('error: ', error);

        console.log('info: ', info);
    }

    render() {
        const {hasError, error, info} = this.state;
        const {children} = this.props;


        if (hasError) {
            return (
                <div className="c-content">
                    <Banner appearance="error" heading="Unable to load page">
                        <Spacing childrenSize="tiny">
                            <p>Logged errors:</p>
                            <pre style={{whiteSpace: 'pre-wrap'}}>
                                <code className="cmds-g-break-word">{`${error}`}</code>
                            </pre>
                            <Divider spacing="small" />
                            
                                <pre style={{whiteSpace: 'pre-wrap'}}>
                                    <code className="cmds-g-break-word">{`${info.componentStack}`}</code>
                                </pre>

                            <Spacing topSize="base">
                                <p>Check your browser console for further information.</p>
                            </Spacing>
                        </Spacing>
                    </Banner>
                </div>
            );
        }
        return children;
    }
}

export {GenericErrorBoundary};