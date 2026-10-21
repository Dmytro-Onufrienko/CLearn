# Root filesystem of the level 8 Linux VM (plan §2.4): Alpine i386 with the virt kernel, musl headers and tcc.
# Built by scripts/build-linux-image.ts; based on v86's tools/docker/alpine/Dockerfile.
# Inputs are pinned (base image digest, tcc commit); Alpine packages come from the 3.21 stable branch, and the
# versions actually installed are written to /etc/clearn-packages.txt and into the image manifest.
FROM --platform=linux/386 docker.io/i386/alpine:3.21.0@sha256:7b0f18085272db228a5b32fd67f4de1e9690bfae60990971bdb0a324347e2401

ARG TCC_COMMIT=e23dabed154a8495f3ac1ff3cc9d04fa1c207893

RUN apk add --no-cache openrc alpine-base agetty alpine-conf linux-virt linux-firmware-none musl-dev

# tcc from source: Alpine has no tcc package for 3.21.
RUN apk add --no-cache --virtual .tccbuild build-base git \
 && git clone https://repo.or.cz/tinycc.git /tmp/tcc && cd /tmp/tcc && git checkout "$TCC_COMMIT" \
 && ./configure --prefix=/usr --config-musl && make -j4 && make install \
 && cd / && rm -rf /tmp/tcc && apk del .tccbuild \
 && printf 'int main(void){return 0;}\n' > /tmp/x.c && tcc -o /tmp/x /tmp/x.c && /tmp/x && rm /tmp/x /tmp/x.c

# Root shell on the serial console without a password: the VM is a sandbox inside the learner's browser tab.
RUN echo 'ttyS0::respawn:/sbin/agetty --autologin root -s ttyS0 115200 vt100' >> /etc/inittab \
 && sed -i 's/^tty[1-6]:/#&/' /etc/inittab \
 && echo "root:" | chpasswd

# https://wiki.alpinelinux.org/wiki/Alpine_Linux_in_a_chroot#Preparing_init_services
RUN for i in devfs dmesg mdev hwdrivers; do rc-update add $i sysinit; done \
 && for i in hwclock modules sysctl hostname bootmisc; do rc-update add $i boot; done \
 && rc-update add killprocs shutdown

# initramfs with the 9p modules: the root filesystem is served by v86 over virtio 9p.
RUN mkinitfs -F "base virtio 9p" $(cat /usr/share/kernel/virt/kernel.release)

RUN { echo "tcc $TCC_COMMIT"; apk info -v | sort; } > /etc/clearn-packages.txt
