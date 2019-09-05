import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
    color?: string;
}

/* eslint-disable max-len */
class DownloadIcon extends PureComponent<Props> {
    render() {
        const {color = 'currentColor'} = this.props;

        return (
            <Icon viewBox="0 0 12 14" {...this.props}>
                <path
                    d="M5.525,3.975 L8.525,6.975 C8.825,7.275 8.825,7.725 8.525,8.025 L5.525,11.025 C5.375,11.175 5.225,11.25 5,11.25 C4.775,11.25 4.625,11.175 4.475,11.025 C4.175,10.725 4.175,10.275 4.475,9.975 L6.2,8.25 L0.5,8.25 C0.05,8.25 -0.25,7.95 -0.25,7.5 C-0.25,7.05 0.05,6.75 0.5,6.75 L6.2,6.75 L4.475,5.025 C4.175,4.725 4.175,4.275 4.475,3.975 C4.775,3.675 5.225,3.675 5.525,3.975 Z M11,3.00370697 C11,2.58744611 11.3328986,2.25 11.75,2.25 C12.1642136,2.25 12.5,2.59103584 12.5,3.00370697 L12.5,11.746293 C12.5,12.1625539 12.1671014,12.5 11.75,12.5 C11.3357864,12.5 11,12.1589642 11,11.746293 L11,3.00370697 Z"
                    fill={color}
                    fillRule="evenodd"
                    id="Download"
                    transform="translate(6.125000, 7.375000) rotate(-270.000000) translate(-6.125000, -7.375000) "
                />
            </Icon>
        );
    }
}

export {DownloadIcon};
/* eslint-disable max-len */
