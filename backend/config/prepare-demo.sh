set -eu
[ "${RENDER:-}" = "true" ] || exit 0
mkdir -p .demo
cd .demo
curl -fsSL --retry 2 https://fastdl.mongodb.org/linux/mongodb-linux-x86_64-debian12-7.0.14.tgz -o server.tgz
echo "62c4bcf5e2fa7a6154ef9cbd170cc0fa480c29752dab3e3059458170c19e47ef  server.tgz" | sha256sum -c -
tar xzf server.tgz --strip-components=2 --wildcards '*/bin/mongod'
rm server.tgz
