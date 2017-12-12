FROM node:9.2-alpine

ENV TEAMCITY_VERSION 2017.1.1
ENV NPM_CONFIG_LOGLEVEL warn

RUN npm install -g lerna
RUN apk add --update bash && rm -rf /var/cache/apk/*

WORKDIR /build

COPY . .

RUN npm install

RUN lerna bootstrap

RUN npm run coverage
