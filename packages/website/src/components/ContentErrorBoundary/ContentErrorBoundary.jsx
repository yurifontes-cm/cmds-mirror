import React, {Component} from 'react';
class ContentErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = {hasError: false};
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
        if (this.state.hasError) {
            return (
                <div className="c-content">
                    <div className="c-details">
                        <h1>Documentations Not Available</h1>
                        <p>Please check if examples.js is configured correctly.</p>

                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

export {ContentErrorBoundary};
