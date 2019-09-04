import React, {PureComponent} from "react";

class ColorKeys extends PureComponent {
  componentDidMount() {
    document.addEventListener("keydown", this.onHandleKeys);
  }

  componentWillUnmount() {
    document.removeEventListener("keydown", this.onHandleKeys);
  }

  onHandleKeys = e => {
    const {keyMap = {}} = this.props;
    const { key } = e;

    const safeKeyMap = { ...keyMap, default: () => {} };

    const callback = safeKeyMap[key] || safeKeyMap.default;

    callback(e);
  };

  render() {
    const {children} = this.props;

    return (
      <div>
        {children}
      </div>
    );
  }
}

export { ColorKeys };
