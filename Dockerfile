FROM node:14.15.0-alpine3.10

ENV TEAMCITY_VERSION 2017.1.1
ENV NPM_CONFIG_LOGLEVEL warn

RUN yarn global add lerna@2.9.0
RUN apk add --update bash && rm -rf /var/cache/apk/*

WORKDIR /build

COPY . .

RUN yarn install

# RUN lerna bootstrap

RUN yarn run lint

RUN yarn run coverage
