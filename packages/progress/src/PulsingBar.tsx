import React, {CSSProperties} from 'react';

interface PulsingBarProps {
    progressStyle: CSSProperties;
    line: string;
    pulseColor: {light: string; dark: string};
}

const PulsingBar = ({progressStyle, line, pulseColor}: PulsingBarProps) => (
    <svg aria-hidden="true" className="cmds-progress__svg" preserveAspectRatio="none" viewBox="0 0 100 4">
        <defs>
            <linearGradient id="gradient" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stop-color={pulseColor.dark} />
                <stop offset="35%" stop-color={pulseColor.dark} />
                <stop offset="50%" stop-color={pulseColor.light} />
                <stop offset="65%" stop-color={pulseColor.dark} />
                <stop offset="100%" stop-color={pulseColor.dark} />
            </linearGradient>
        </defs>

        <pattern id="pattern" x="0" y="0" width="500%" height="100%" patternUnits="userSpaceOnUse">
            <rect x="-150%" y="0" width="250%" height="100%" fill="url(#gradient)">
                <animate
                    attributeType="XML"
                    attributeName="x"
                    from="-150%"
                    to="50%"
                    dur="3s"
                    repeatCount="indefinite"
                />
            </rect>
            <rect x="-350%" y="0" width="250%" height="100%" fill="url(#gradient)">
                <animate
                    attributeType="XML"
                    attributeName="x"
                    from="-350%"
                    to="-150%"
                    dur="3s"
                    repeatCount="indefinite"
                />
            </rect>
        </pattern>

        <path className="cmds-progress__path cmds-progress__bg" d={line} />
        <line
            className="cmds-progress__path cmds-progress__fg cmds-progress--pulse"
            x1="0"
            x2="100%"
            y1="0"
            y2="0"
            stroke="url(#pattern)"
            style={progressStyle}
        />
    </svg>
);

export {PulsingBar};
