FROM php:8.6-fpm-trixie
ARG TIMEZONE

COPY php.ini /usr/local/etc/php/conf.d/docker-php-config.ini

RUN apt-get update && apt-get install -y --no-install-recommends \
    gnupg \
    g++ \
    procps \
    openssl \
    git \
    unzip \
    libzip-dev \
    libfreetype6-dev \
    libpng-dev \
    libjpeg-dev \
    libicu-dev  \
    libonig-dev \
    libxslt1-dev \
    vim \
    jq \
    acl \
    && rm -rf /var/lib/apt/lists/* \
    && echo 'alias sf="php bin/console"' >> ~/.bashrc

# opcache and pdo are already compiled into the official PHP >= 8.5 image
RUN docker-php-ext-configure gd --with-jpeg --with-freetype \
    && docker-php-ext-install -j"$(nproc)" sockets pdo_mysql zip xsl gd intl exif mbstring

# Node.js (LTS) + Yarn, needed by Webpack Encore
RUN curl -fsSL https://deb.nodesource.com/setup_24.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && npm install -g yarn \
    && rm -rf /var/lib/apt/lists/*

# Set timezone
#RUN ln -snf /usr/share/zoneinfo/${TIMEZONE} /etc/localtime && echo ${TIMEZONE} > /etc/timezone \
#    && printf '[PHP]\ndate.timezone = "%s"\n', ${TIMEZONE} > /usr/local/etc/php/conf.d/tzone.ini \
#    && "date"

COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

WORKDIR /home/app
