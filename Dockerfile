# The central server. Uses the release binaries in bin/ (scripts/build.ps1), so no RUN is
# needed for the final image and both CPUs build without emulation.
FROM --platform=$BUILDPLATFORM alpine:3.22 AS base
RUN apk add --no-cache tzdata && install -d -m 0700 /data

FROM alpine:3.22
LABEL org.opencontainers.image.source=https://github.com/nourddinak/nodrella \
      org.opencontainers.image.description="Self-hosted server monitoring for your VPSs: the central server" \
      org.opencontainers.image.licenses=PolyForm-Noncommercial-1.0.0
ARG TARGETARCH
COPY --from=base /usr/share/zoneinfo /usr/share/zoneinfo
COPY --from=base --chown=10001:10001 --chmod=0700 /data /data
COPY --chmod=0755 bin/ops-server-linux-$TARGETARCH /usr/local/bin/ops-server
COPY LICENSE /LICENSE
ENV OPS_DATA_DIR=/data OPS_LISTEN=127.0.0.1:8090
USER 10001:10001
VOLUME /data
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --start-interval=2s CMD wget -qO /dev/null "http://$OPS_LISTEN/api/health"
ENTRYPOINT ["ops-server"]
CMD ["serve"]
