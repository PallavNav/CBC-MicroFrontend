# build environment
FROM node:17.7.1-alpine as builder
WORKDIR /app
ENV PATH /app/node_modules/.bin:$PATH
COPY package.json ./
COPY package-lock.json ./
RUN npm config set strict-ssl false
RUN npm ci
RUN npm cache clean --force
RUN npm install react-scripts@latest
COPY . ./
RUN npm run build

USER nonroot:nonroot
# production environment
FROM nginx:stable-alpine
#FROM nginxinc/nginx-unprivileged
COPY --from=builder /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
RUN chmod -R 770 /var/cache/nginx /var/run /var/log/nginx
EXPOSE 8083
CMD ["nginx", "-g", "daemon off;"]

