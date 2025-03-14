import React, {Component} from 'react';
import ReactDOM from 'react-dom';

interface ModalPortalProps {
    children: React.ReactNode;
}

class ModalPortal extends Component<ModalPortalProps> {
    el: Element;

    readonly modalMountElement = document.getElementById('modalportal');

    constructor(props: ModalPortalProps) {
        super(props);
        this.el = document.createElement('div');
    }

    componentDidMount() {
        if (this.modalMountElement) {
            this.modalMountElement.appendChild(this.el);
        }
    }

    componentWillUnmount() {
        if (this.modalMountElement) {
            this.modalMountElement.removeChild(this.el);
        }
    }

    render() {
        return ReactDOM.createPortal(this.props.children, this.el);
    }
}

export {ModalPortal};
