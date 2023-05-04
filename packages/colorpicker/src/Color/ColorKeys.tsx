import React, {PureComponent} from 'react';

type ColorKeysProps = {
    keyMap: {};
};

class ColorKeys extends PureComponent<ColorKeysProps> {
    componentDidMount() {
        document.addEventListener('keydown', this.onHandleKeys);
    }

    componentWillUnmount() {
        document.removeEventListener('keydown', this.onHandleKeys);
    }

    onHandleKeys = (e: KeyboardEvent): void => {
        const {keyMap = {}} = this.props;
        const {key} = e;

        const safeKeyMap = {...keyMap, default: () => {}};

        const callback = (safeKeyMap as any)[key] || safeKeyMap.default;

        callback(e);
    };

    render() {
        const {children} = this.props;

        return <React.Fragment>{children}</React.Fragment>;
    }
}

export {ColorKeys};
