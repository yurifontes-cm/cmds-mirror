import React, {PureComponent} from 'react';
import _ from 'lodash';
import {TweenLite, EasePack} from 'gsap';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Confetti.scss';

class Confetti extends PureComponent {
    static propTypes = {
        /** Angle of the confetti's explosion */
        angle: PropTypes.number,
        /** Duration in seconds the confetti display */
        decay: PropTypes.number,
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
        gravity: 1200,
        particles: 120,
        spread: 60,
        velocity: 10000,
    }

    constructor(props, context) {
        super(props, context);

        this.state = {
            isActive: false,
            posX: props.posX ? props.posX : false,
            posY: props.posY ? props.posY : false,
        };
    }

    componentDidMount() {
        // Set the default posX & posY
        this.setState(state => ({
            posX: state.posX ? state.posX : window.innerWidth,
            posY: state.posY ? state.posY : -100,
        }));

        // Setup a canvas
        this.canvas = document.getElementById('confetti');
        this.dpr = window.devicePixelRatio || 1;
        this.ctx = this.refs.canvas.getContext('2d');
        this.ctx.scale(this.dpr, this.dpr);

        // Add confetti here
        this.confettiSpriteIds = [];
        this.confettiSprites = {};

        // this.vector = {
        //     x: this.state.posX,
        //     y: this.state.posY,
        // };

        // Bind methods
        // this.render = this.render.bind(this);
        // this.triggerConfetti = this.triggerConfetti.bind(this);
        // this.setCanvasSize = this.setCanvasSize.bind(this);

        this.setupListeners();
        this.setCanvasSize();

        // Fire off Confetti
        this.timer = setTimeout(this.triggerConfetti, 15);
    }

    setupListeners = () => {
        // Use TweenLite tick event for the render loop
        // https://greensock.com/docs/TweenLite/static.ticker
        TweenLite.ticker.addEventListener('tick', this.trigger);
    }

    setCanvasSize = () => {
        this.canvas.width = window.innerWidth * this.dpr;
        this.canvas.height = window.innerHeight * this.dpr;
        this.canvas.style.width = window.innerWidth + 'px';
        this.canvas.style.height = window.innerHeight + 'px';
    };

    triggerConfetti = event => {
        const x = this.state.posX;
        const y = this.state.posY;

        const angle = this.props.angle;
        const particles = this.props.particles;
        const velocity = this.props.velocity;

        this.addConfettiParticles(particles, angle, velocity, x, y);
    }

    // eslint-disable-next-line
    addConfettiParticles = (amount, angle, velocity, x, y) => {
        let i = 0;

        const rangeX = x;

        while (i < amount) {
            x = _.random(0, rangeX);

            // sprite
            const r = _.random(4, 6) * this.dpr;
            const d = _.random(15, 25) * this.dpr;

            const cr = _.random(30, 255);
            const cg = _.random(30, 230);
            const cb = _.random(30, 230);
            const color = `rgb(${cr}, ${cg}, ${cb})`;

            const tilt = _.random(10, -10);
            const tiltAngleIncremental = _.random(0.07, 0.05);
            const tiltAngle = 0;

            const fallMax = _.random(3, 3.1);
            const fall = _.random(2.5, fallMax);

            const id = _.uniqueId();
            const sprite = {
                [id]: {
                    angle,
                    velocity,
                    x,
                    y,
                    r,
                    d,
                    color,
                    tilt,
                    tiltAngleIncremental,
                    tiltAngle,
                    fall,
                },
            };

            Object.assign(this.confettiSprites, sprite);
            this.confettiSpriteIds.push(id);
            this.tweenConfettiParticle(id);
            i++;
        }
    };

    tweenConfettiParticle = id => {
        const minAngle = this.confettiSprites[id].angle - this.props.spread / 2;
        const maxAngle = this.confettiSprites[id].angle + this.props.spread / 2;

        const minVelocity = this.confettiSprites[id].velocity / 4;
        const maxVelocity = this.confettiSprites[id].velocity;

        // Physics Props
        const velocity = _.random(minVelocity, maxVelocity);
        const angle = _.random(minAngle, maxAngle);
        const gravity = this.props.gravity;
        const friction = _.random(0.1, 0.25);
        const d = 0;

        // https://greensock.com/docs/TweenLite/static.to
        TweenLite.to(this.confettiSprites[id], this.props.decay, {
            d,
            ease: Power4.easeIn,
            onUpdate: () => {
                //console.log(this.confettiSprites[id].y);
            },
            onComplete: () => {
                // remove confetti sprite and id
                _.pull(this.confettiSpriteIds, id);
                delete this.confettiSprites[id];
            },
        });
    };

    updateConfettiParticle = id => {
        const sprite = this.confettiSprites[id];

        //const tiltAngle = 0.0005 * sprite.d;
        const tiltAngle = _.random(0.00005, 0.00015) * sprite.d;

        sprite.angle += 0.01;
        sprite.tiltAngle += tiltAngle;
        sprite.tiltAngle += sprite.tiltAngleIncremental;
        sprite.tilt = (Math.sin(sprite.tiltAngle - (sprite.r / 2))) * sprite.r * 1.5;
        // http://www.thesoftwaresimpleton.com/blog/2016/05/25/sine-wave/
        // https://plot.ly/javascript/animations/
        // sprite.y += Math.sin(sprite.angle + sprite.r / 2) * 2;
        // sprite.x += Math.cos(sprite.angle) / 2;
    };

    drawConfetti = () => {
        this.confettiSpriteIds.map(id => {
            const sprite = this.confettiSprites[id];

            this.ctx.beginPath();
            this.ctx.lineWidth = sprite.d / 2;
            this.ctx.strokeStyle = sprite.color;
            this.ctx.moveTo(sprite.x + sprite.tilt + sprite.r, sprite.y);
            this.ctx.lineTo(sprite.x + sprite.tilt, sprite.y + sprite.tilt + sprite.r);
            this.ctx.stroke();

            sprite.y += Math.sin(sprite.fall) * sprite.angle / _.random(19.1, 20);
            sprite.x += Math.cos(sprite.angle) / _.random(2.1, 4);

            this.updateConfettiParticle(id);
        });
    };

    trigger = () => {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.drawConfetti();
    };

    render() {
        const {...props} = this.props;

        return (
            <canvas
                id="confetti"
                className="c-confetti"
                ref="canvas"
            />
        )
    }
};

export { Confetti };
