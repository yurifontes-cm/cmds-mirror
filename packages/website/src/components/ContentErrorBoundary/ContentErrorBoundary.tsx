import React, {Component} from 'react';
import {Alert} from '../Alert';
import {Spacing} from '@cmds/spacing';

class ContentErrorBoundary extends Component<any, any> {
    constructor(props: any) {
        super(props);
        this.state = {hasError: false};
    }

    componentDidCatch(error: any, info: any) {
        this.setState({
            hasError: true,
            error,
            info,
        });

        console.log('error: ', error);

        console.log('info: ', info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <Alert appearance="error">
                    <div className="c-content-error-boundary">
                        <p>Logged errors:</p>
                        <pre style={{whiteSpace: 'pre-wrap'}}>
                            <code className="cmds-g-break-word">{`${this.state.error}`}</code>
                        </pre>
                        <p>Check your browser console for further information.</p>
                    </div>
                </Alert>
            );
        }
        return this.props.children;
    }
}

export {ContentErrorBoundary};
