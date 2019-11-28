import React, {PureComponent} from 'react';
import {TweenLite} from 'gsap';
import PropTypes from 'prop-types';
import './Confetti.scss';

const random = (max: number, min: number, _int?: boolean): number => {
    const maxVal = max === 0 || max ? max : 1;
    const minVal = min || 0;
    const genVal = min + (maxVal - minVal) * Math.random();

    return _int ? Math.round(genVal) : genVal;
};

const uniqueId = (): string => {
    return (
        '_' +
        Math.random()
            .toString(36)
            .substr(2, 9)
    );
};

interface Props {
    angle: number;
    decay: number;
    delay: number;
    gravity: number;
    particles: number;
    posX?: number;
    posY?: number;
    spread: number;
    velocity: number;
}

interface State {
    posX: number;
    posY: number;
}

interface ConfettiParticle {
    amount: number;
    angle: number;
    gravity: number;
    i: number;
    rangeX: number;
    velocity: number;
    x: number;
    y: number;
}

interface ConfettiPartial {
    amount: number;
    angle: number;
    velocity: number;
    x: number;
    y: number;
}

class Confetti extends PureComponent<Props, State> {
    timer: any;
    dpr: any;
    ctx: any;
    canvas: any;
    confettiSpriteIds: any;
    confettiSprites: any;

    static propTypes = {
        /** Angle of the confetti's explosion */
        angle: PropTypes.number,
        /** Duration in seconds the confetti display */
        decay: PropTypes.number,
        /** Delay showing the confetti in milliseconds. 1000 is 1 second. */
        delay: PropTypes.number,
        /** Gravity that pulls down the confetti  */
        gravity: PropTypes.number,
        /** Number of confetti */
        particles: PropTypes.number,
        /** X starting position of the confetti's explosion */
        posX: PropTypes.number,
        /** Y starting position of the confetti's explosion */
        posY: PropTypes.number,
        /** Spread of the angle confetti explode */
        spread: PropTypes.number,
        /** Velocity of confetti falling down */
        velocity: PropTypes.number,
    };

    static defaultProps = {
        angle: 225,
        decay: 7,
        delay: 15,
        gravity: 2.5,
        particles: 120,
        spread: 60,
        velocity: 10000,
    };

    constructor(props: Props) {
        super(props);

        this.state = {
            posX: props.posX ? props.posX : window.innerWidth,
            posY: props.posY ? props.posY : -100,
        };
    }

    componentDidMount() {
        this.dpr = window.devicePixelRatio || 1;
        this.ctx = this.canvas.getContext('2d');
        this.ctx.scale(this.dpr, this.dpr);

        // Add confetti here
        this.confettiSpriteIds = [];
        this.confettiSprites = {};

        this.setupListeners();
        this.setCanvasSize();

        // Fire off Confetti
        this.timer = setTimeout(this.triggerConfetti, this.props.delay);
    }

    setupListeners = () => {
        // Use TweenLite tick event for the render loop
        // https://greensock.com/docs/TweenLite/static.ticker
        TweenLite.ticker.addEventListener('tick', this.trigger);
    };

    setCanvasSize = () => {
        const {canvas} = this;
        const {innerWidth, innerHeight} = window;

        canvas.width = innerWidth;
        canvas.height = innerHeight;
        canvas.style.width = innerWidth + 'px';
        canvas.style.height = innerHeight + 'px';
    };

    triggerConfetti = () => {
        const {angle, particles: amount, velocity} = this.props;
        const {posX: x, posY: y} = this.state;

        this.addConfettiParticles({amount, angle, velocity, x, y});
    };

    // eslint-disable-next-line
    generateConfettiParticles = ({amount, angle, gravity, i, rangeX, velocity, x, y}: ConfettiParticle) => {
        if (i >= amount) {
            return;
        }

        x = random(0, rangeX);

        // sprite
        const r = random(4, 6);
        const d = random(15, 25);

        const cr = random(30, 255, true);
        const cg = random(30, 230, true);
        const cb = random(30, 230, true);
        const color = `rgb(${cr}, ${cg}, ${cb})`;

        const tilt = random(10, -10);
        const tiltAngleIncremental = random(0.07, 0.05);
        const tiltAngle = 0;

        const fallMax = random(3, 3.1);
        const fall = random(gravity, fallMax);

        const id = uniqueId();
        const sprite = {
            [id]: {
                angle,
                color,
                d,
                fall,
                r,
                tilt,
                tiltAngle,
                tiltAngleIncremental,
                velocity,
                x,
                y,
            },
        };

        // eslint-disable-next-line
        Object.assign(this.confettiSprites, sprite);
        this.confettiSpriteIds.push(id);
        this.tweenConfettiParticle(id);

        this.generateConfettiParticles({amount, angle, gravity, i: i + 1, rangeX, velocity, x, y});
    };

    // eslint-disable-next-line
    addConfettiParticles = ({amount, angle, velocity, x, y}: ConfettiPartial): void => {
        const {gravity} = this.props;
        const rangeX = x;

        this.generateConfettiParticles({amount, angle, gravity, i: 0, rangeX, velocity, x, y});
    };

    tweenConfettiParticle = (id: string) => {
        // https://greensock.com/docs/TweenLite/static.to
        TweenLite.to(this.confettiSprites[id], this.props.decay, {
            d: 0,
            onComplete: () => {
                // remove confetti sprite and id
                delete this.confettiSprites[id];
            },
        });
    };

    updateConfettiParticle = (id: string) => {
        const sprite = this.confettiSprites[id];
        const tiltAngle = random(0.00005, 0.00015) * sprite.d;

        sprite.angle += 0.01;
        sprite.tiltAngle += tiltAngle;
        sprite.tiltAngle += sprite.tiltAngleIncremental;
        sprite.tilt = Math.sin(sprite.tiltAngle - sprite.r / 2) * sprite.r * 1.5;
    };

    drawConfetti = () => {
        const {ctx} = this;

        this.confettiSpriteIds.map((id: string) => {
            const sprite = this.confettiSprites[id];

            if (sprite !== undefined) {
                ctx.beginPath();
                ctx.lineWidth = sprite.d / 2;
                ctx.strokeStyle = sprite.color;
                ctx.moveTo(sprite.x + sprite.tilt + sprite.r, sprite.y);
                ctx.lineTo(sprite.x + sprite.tilt, sprite.y + sprite.tilt + sprite.r);
                ctx.stroke();

                // http://www.thesoftwaresimpleton.com/blog/2016/05/25/sine-wave/
                // https://plot.ly/javascript/animations/
                sprite.y += (Math.sin(sprite.fall) * sprite.angle) / random(19.1, 20);
                sprite.x += Math.cos(sprite.angle) / random(2.1, 4);

                this.updateConfettiParticle(id);
            }
        });
    };

    trigger = () => {
        const {width, height} = this.canvas;
        const {ctx} = this;

        if (this.canvas) {
            ctx.clearRect(0, 0, width, height);
            this.drawConfetti();
        }
    };

    render() {
        return (
            <canvas
                className="c-confetti"
                id="confetti"
                ref={canvas => {
                    this.canvas = canvas;
                }}
            />
        );
    }
}

export {Confetti};
