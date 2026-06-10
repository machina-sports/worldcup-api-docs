# Static docs — built dist served by nginx
FROM nginx:1.27-alpine
COPY .vitepress/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
