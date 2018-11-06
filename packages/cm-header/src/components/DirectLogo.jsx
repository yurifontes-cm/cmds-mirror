import React, {PureComponent} from 'react';

class DirectLogo extends PureComponent {
    render() {
        const {imgSrc, theme = 'blue'} = this.props;

        const logoFillColour = theme === 'blue' ? '#fff' : '#7856FF';

        return (
            <a className="c-site-logo"
                href="/"
                rel="home">
                {imgSrc ? (
                    <img src={imgSrc} />
                ) : (
                    <svg height="14"
                        viewBox="0 0 22 14"
                        width="22"
                        xmlns="http://www.w3.org/2000/svg">
                        <g fill={logoFillColour}
                            fillRule="evenodd">
                            {/* eslint-disable-next-line max-len */}
                            <path d="M21.77.344c-.264-.355-.783-.442-1.16-.193L.157 13.64c.15.2.4.334.682.333h20.248c.46 0 .834-.35.834-.785V.782c-.003-.152-.052-.304-.15-.438M1.32.15C.942-.097.423-.01.158.344.058.477.01.63.008.78v12.43L9.745 5.7 1.32.15" />
                        </g>
                    </svg>
                )}
            </a>
        );
    }
}

export {DirectLogo};
