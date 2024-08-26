FROM node:20.17-bookworm

ENV TEAMCITY_VERSION="2017.1.1"
ENV NPM_CONFIG_LOGLEVEL="warn"

RUN yarn global add lerna@2.9.0
WORKDIR /build
COPY . .
RUN yarn install
RUN yarn run lint
