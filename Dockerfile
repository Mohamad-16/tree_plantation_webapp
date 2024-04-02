FROM node:20.9.0 as builder
RUN mkdir -p /usr/src/app
WORKDIR /usr/src/app
COPY . /usr/src/app
RUN npm i
RUN npm run build

FROM nginx:alpine
COPY nginx/default.conf /etc/nginx/conf.d/
COPY --from=builder /usr/src/app/dist/davinci-angular /usr/share/nginx/html
#COPY dist /usr/share/nginx/html
EXPOSE 80


