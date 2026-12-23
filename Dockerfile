#########
# TOOLS #
#########

# Use node as the base image
FROM node:26.15.1-trixie as tools

# Install uv and python
COPY --from=ghcr.io/astral-sh/uv:0.14.0 /uv /uvx /bin/
RUN uv python install 3.15 && uv cache clean

# Build time variables
ARG DEBIAN_FRONTEND=noninteractive

RUN set -e && \
    # Update and install system dependencies
    apt-get update -qq && \
    apt-get install -yqq --no-install-recommends \
    git wget curl zip unzip p7zip-full tree ripgrep && \
    rm -rf /var/lib/apt/lists/* && \
    # Git config
    git config --system --add safe.directory '*'

WORKDIR /workspaces/vdl-plugin-http-rpc-py

################
# DEVCONTAINER #
################

FROM tools AS devcontainer

CMD ["sleep", "infinity"]
