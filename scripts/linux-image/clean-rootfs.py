# Copies a `docker export` tar without the files Docker manages: /.dockerenv makes OpenRC believe it runs in a
# container and skip services (hostname, hwclock); /etc/hostname and /etc/hosts hold the build container's values.
# Usage: python clean-rootfs.py <in.tar> <out.tar>
import io
import sys
import tarfile

REPLACE = {"etc/hostname": b"localhost\n", "etc/hosts": b"127.0.0.1\tlocalhost\n::1\tlocalhost\n"}

with tarfile.open(sys.argv[1]) as src, tarfile.open(sys.argv[2], "w", format=tarfile.PAX_FORMAT) as dst:
    for member in src:
        name = member.name.removeprefix("./")
        if name == ".dockerenv":
            continue
        if name in REPLACE:
            member.size = len(REPLACE[name])
            dst.addfile(member, io.BytesIO(REPLACE[name]))
        else:
            dst.addfile(member, src.extractfile(member) if member.isfile() else None)
