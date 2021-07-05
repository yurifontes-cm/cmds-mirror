import classNames from 'classnames';
import React from 'react';
import {getAccentColor50Percent} from './illustrationColourUtils';
import {CustomerType} from './illustrationColourUtils';

import './Illustration.scss';

interface NewCampaignIllustrationProps {
    size?: string;
    customerType?: CustomerType;
}

const NewCampaignIllustration = ({size = 'base', customerType}: NewCampaignIllustrationProps) => {
    const classSvg = classNames({
        [`c-illustration--${size}`]: size,
    });

    return (
        <svg className={classSvg} viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="Property 1=Create email campaign">
                <path
                    id="Shape"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M170.156 403.974C104.38 368.86 67.8087 291.15 92.7246 235.28C134.075 142.558 236.276 210.095 273.805 191.321C311.333 172.548 406.428 194.934 402.485 257.511C398.542 320.087 392.974 385.59 313.778 412.377C273.06 426.149 219.886 427.05 179.035 408.37C176.02 406.992 173.059 405.524 170.156 403.974Z"
                    fill="#ECECED"
                />
                <path
                    id="Accent 50%"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M165.433 225.966L256 286.499L346.567 225.966H165.433H346.567H165.433Z"
                    fill={getAccentColor50Percent('#CCC0FF', customerType)}
                />
                <path
                    id="Shape_2"
                    d="M352.609 226.399L352.608 326.582L352.608 326.428C352.608 340.742 341.127 352.374 326.874 352.605L326.441 352.609H185.559C171.251 352.609 159.626 341.119 159.395 326.861L159.392 326.586L159.392 226.272C159.38 226.055 159.377 225.838 159.387 225.621L159.401 225.403C159.535 222.906 161.186 220.811 163.45 220.025L252.643 160.41C254.629 159.083 257.205 159.053 259.218 160.32L259.357 160.41L348.55 220.025C350.77 220.796 352.402 222.826 352.59 225.261L352.6 225.417C352.61 225.535 352.616 225.654 352.619 225.772V226.103C352.619 226.202 352.614 226.301 352.609 226.399ZM226.322 273.93L171.679 328.833C172.807 335.4 178.472 340.412 185.326 340.523L185.559 340.525H326.441C333.395 340.525 339.173 335.481 340.319 328.847L285.397 274.118L259.357 291.522C257.371 292.85 254.795 292.88 252.782 291.613L252.643 291.522L226.322 273.93ZM340.525 237.271L295.643 267.269L340.525 311.994V237.271ZM171.475 237.271V311.909L216.084 267.088L171.475 237.271ZM326.655 232.008H185.345L256 279.232L326.655 232.008ZM256 172.7L185.344 219.925H326.655L256 172.7Z"
                    fill="#2A2941"
                />
            </g>
        </svg>
    );
};

export {NewCampaignIllustration};
